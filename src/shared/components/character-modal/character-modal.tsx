import { Modal, ScrollArea, useViewportService } from '@design-system'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { type CharacterData, type ItemSize } from '../../state/types'
import { useUserLocalPrefsStore } from '../../state/use-user-local-prefs'
import { useCharacterLabel } from '../../utils/use-character-label'
import { useCharacterListing } from '../../utils/use-character-listing'
import { countFilters } from '../../utils/various'
import { ModalTitle } from '../_shared/modal-title'
import { AppearanceSection } from '../appearance-section/appearance-section'
import { CharacterItem } from '../character-item/character-item'
import { FiltersSection, type Filters } from '../filters-section/filters-section'
import { ItemList, type ItemListTokenKeys } from '../item-list/item-list'
import { ListHeader } from '../list-header/list-header'
import { SelectionSlots, type CharacterModalSelection } from './_partials/selection-slots'
import { SlotCorner } from './_partials/slot-corner'

export { type CharacterModalSelection }

export interface CharacterModalProps {
  opened: boolean
  title: string
  selection?: CharacterModalSelection
  className?: string
  onSelect?: (character: CharacterData | null, slotIndex?: number) => void
  onPickSlot?: (slotIndex: number) => void
  onSwapSlots?: (sourceIndex: number, targetIndex: number) => void
  onClose?: () => void
}

export const CharacterModal = (props: CharacterModalProps) => {
  const { opened, title, selection, onSelect, onPickSlot, onSwapSlots, onClose } = props
  const { t } = useTranslation()
  const { isViewportMaxMD } = useViewportService()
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

  const tokenKeysBySize: Record<ItemSize, ItemListTokenKeys> = {
    sm: { itemWidth: 'md-2', minGap: 'xs-2', maxGap: 'xs-3' },
    md: { itemWidth: 'md-3', minGap: 'xs-3', maxGap: 'xs-5' },
    lg: { itemWidth: 'md-4', minGap: 'xs-4', maxGap: 'xs-6' },
  }
  const tokenKeys = tokenKeysBySize[userSettings.charItemSize]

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

  const renderFilters = () => (
    <div className="gap-sm-2 flex flex-1 flex-col">
      <FiltersSection type="character" filters={filters} surface="paper" onChange={setFilters} />
      <AppearanceSection type="character" className="pb-xs-9" />
    </div>
  )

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
      sheetLabel={isViewportMaxMD && t('general.label.filters')}
      sheetBody={isViewportMaxMD && renderFilters()}
      noFooter
      classNames={{
        body: cx('gap-sm-0 flex h-full overflow-auto!', isViewportMaxMD ? 'flex-col px-0!' : 'overflow-visible! pr-0!'),
      }}
      data-character-modal
      onClose={onClose}
    >
      {/* LEFT SIDE */}
      <div
        className={cx(
          'gap-sm-0 flex min-h-0 flex-col',
          isViewportMaxMD ? 'mx-xs-9' : 'min-w-character-card w-character-card',
        )}
      >
        {selection && (
          <SelectionSlots
            selection={selection}
            className={cx(isViewportMaxMD ? 'mx-auto' : 'mr-xs-3')}
            onPickSlot={onPickSlot}
            onClearSlot={(slotIndex) => onSelect?.(null, slotIndex)}
            onSwapSlots={onSwapSlots}
          />
        )}
        {!isViewportMaxMD && <ScrollArea className="min-h-0 flex-1">{renderFilters()}</ScrollArea>}
      </div>

      {/* RIGHT SIDE */}
      <div className={cx('relative flex-1', isViewportMaxMD && 'mt-sm-1 ml-xs-9 min-h-0')}>
        <ListHeader
          title={t('genshin.label.characters')}
          itemCount={listedCharacters.length}
          filterCount={countFilters(filters)}
          search={filters.search}
          surface="paper"
          className="-top-xs-3 absolute left-0 z-10 -translate-y-full"
        />

        <ScrollArea className="h-full overflow-y-scroll!">
          {listedCharacters.length === 0 ? (
            <p className="text-size-sm text-color-text-subtle">{t('genshin.notice.noCharacters')}</p>
          ) : (
            <ItemList
              tokenKeys={tokenKeys}
              renderCells={(cellStyle) => {
                return listedCharacters.map((char) => {
                  const slotIndex = getCharSlotIndex(char)
                  return (
                    <li key={char.id} className="relative" style={cellStyle}>
                      <CharacterItem
                        character={char}
                        selected={slotIndex > -1}
                        size={userSettings.charItemSize}
                        topLabel={userSettings.charLabelTop && computeLabel(char, userSettings.charLabelTop)}
                        botLabel={userSettings.charLabelBottom && computeLabel(char, userSettings.charLabelBottom)}
                        onClick={onClickCharacter}
                      >
                        {slotIndex > -1 && <SlotCorner digit={String(slotIndex + 1)} selected />}
                      </CharacterItem>
                    </li>
                  )
                })
              }}
              centered={isViewportMaxMD}
            />
          )}
        </ScrollArea>
      </div>
    </Modal>
  )
}
