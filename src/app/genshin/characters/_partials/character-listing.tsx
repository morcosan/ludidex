import { CharacterItem, type CharacterItemProps } from '@app-shared/components'
import {
  CHARACTER_STATUSES,
  GENSHIN_CHARACTERS,
  RATING_VALUES,
  TIER_LIST_VALUES,
  type GenshinCharacter,
} from '@app-shared/data'
import { type CharacterLabel, type ItemSize } from '@app-shared/state/types'
import { useUserDataStore } from '@app-shared/state/use-user-data'
import { useUserSettingsStore } from '@app-shared/state/use-user-settings'
import { useCharacterLabel } from '@app-shared/utils/use-character-label'
import { type ViewType } from '@app-shared/utils/use-view-options'
import { formatInteger } from '@app-shared/utils/various'
import { ScrollArea } from '@design-system'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { DragDropPlaceholder } from '../../_shared/drag-drop-placeholder'
import { DraggableItem } from '../../_shared/draggable-item'
import { RankingView } from '../../_shared/ranking-view'
import { SortingView } from '../../_shared/sorting-view'
import { type ListingClassNames, type RankValue } from '../../_shared/types'
import {
  CHAR_TIER_KEYS_BY_VIEW,
  CHAR_VIEW_CONFIGS,
  type CharSortViewType,
  type CharTierViewType,
  type CharViewType,
} from '../_config'

interface CharacterListingProps extends ReactProps {
  characters: GenshinCharacter[]
  viewType: CharViewType
  sortItems: (items: GenshinCharacter[]) => GenshinCharacter[]
  selectedItemId?: string
  search?: string
  onClickItem?: (character: GenshinCharacter) => void
}

export const CharacterListing = (props: CharacterListingProps) => {
  const { characters, viewType, sortItems, selectedItemId, search, className, onClickItem } = props
  const { t } = useTranslation()
  const userData = useUserDataStore((state) => state.userData?.genshin)
  const setGenshinCharacter = useUserDataStore((state) => state.setGenshinCharacter)
  const userSettings = useUserSettingsStore((state) => state.userSettings)
  const { getCharLabel } = useCharacterLabel()
  const [draggedItem, setDraggedItem] = useState<GenshinCharacter | null>(null)

  const isRankingView = viewType.startsWith('tier-') || viewType === 'rating' || viewType === 'status'
  const isSortingView = viewType.startsWith('sort-')
  const sortingConfig = isSortingView ? CHAR_VIEW_CONFIGS[viewType as CharSortViewType] : undefined

  const classNamesBySize: Record<ItemSize, ListingClassNames> = {
    sm: { list: 'gap-xs-3 p-xs-3', row: 'min-h-md-1' },
    md: { list: 'gap-xs-4 p-xs-4', row: 'min-h-md-4' },
    lg: { list: 'gap-xs-6 p-xs-6', row: 'min-h-md-6' },
  }
  const classNames = classNamesBySize[userSettings.charItemSize]

  const getValue = (character: GenshinCharacter, viewType: ViewType) => {
    const characterUserData = userData?.characters?.[character.id]
    if (viewType === 'rating') return characterUserData?.rating
    if (viewType === 'status') return characterUserData?.status
    const tierListKey = CHAR_TIER_KEYS_BY_VIEW[viewType as CharTierViewType]
    return tierListKey ? characterUserData?.tierLists?.[tierListKey] : undefined
  }

  const getSortCharLabel = (character: GenshinCharacter, existingLabel: CharacterLabel | null): string | undefined => {
    if (!viewType.startsWith('sort-')) return undefined

    const config = CHAR_VIEW_CONFIGS[viewType as CharSortViewType]
    if (config.label === existingLabel) return undefined

    const value = config.getValue(character, userData?.characters?.[character.id])
    if (value === undefined) return undefined

    const formattedValue = `${formatInteger(value, config.step >= 1_000)}${config.type === 'percent' ? '%' : ''}`
    if (viewType === 'sort-level') return t('game.format.level', { value: formattedValue })
    if (viewType === 'sort-hp') return t('game.format.hp', { value: formattedValue })
    if (viewType === 'sort-atk') return t('game.format.atk', { value: formattedValue })
    if (viewType === 'sort-def') return t('game.format.def', { value: formattedValue })
    if (viewType === 'sort-em') return t('game.format.em', { value: formattedValue })
    if (viewType === 'sort-er') return t('game.format.er', { value: formattedValue })
    if (viewType === 'sort-crit-rate') return t('game.format.critRate', { value: formattedValue })
    if (viewType === 'sort-crit-dmg') return t('game.format.critDmg', { value: formattedValue })
    if (viewType === 'sort-base-attack') return t('game.format.baseAttack', { value: formattedValue })
  }

  const handleDropItem = (character: GenshinCharacter, newValue: RankValue) => {
    const characterData = userData?.characters?.[character.id]

    if (viewType === 'rating') {
      const rating = RATING_VALUES.find((rating) => rating === newValue)
      setGenshinCharacter(character.id, { ...characterData, rating })
      return
    }

    if (viewType === 'status') {
      const status = CHARACTER_STATUSES.find((status) => status === newValue)
      setGenshinCharacter(character.id, { ...characterData, status })
      return
    }

    const tierListKey = CHAR_TIER_KEYS_BY_VIEW[viewType as CharTierViewType]
    if (tierListKey) {
      const tierListValue = TIER_LIST_VALUES.find((tier) => tier === newValue)
      const tierLists = { ...characterData?.tierLists, [tierListKey]: tierListValue }
      setGenshinCharacter(character.id, { ...characterData, tierLists })
    }
  }

  const renderItem = (character: GenshinCharacter, isTarget?: boolean, isGhost?: boolean) => {
    const render = (ref?: CharacterItemProps['ref'], hasPlaceholder?: boolean) => (
      <>
        <CharacterItem
          ref={ref}
          character={character}
          selected={selectedItemId === character.id}
          status={userData?.characters?.[character.id]?.status}
          size={userSettings.charItemSize}
          labelTop={
            userSettings.charLabelTop
              ? getCharLabel(character, userSettings.charLabelTop)
              : getSortCharLabel(character, userSettings.charLabelBottom)
          }
          labelBottom={getCharLabel(character, userSettings.charLabelBottom)}
          search={search}
          className={!ref ? cx('invisible') : undefined}
          onClick={onClickItem}
        />
        {isTarget && hasPlaceholder && <DragDropPlaceholder />}
      </>
    )

    return (
      <li key={character.id} className="relative">
        {isRankingView ? (
          isGhost ? (
            render(undefined, true)
          ) : (
            <DraggableItem id={character.id} value={character} onDrag={setDraggedItem} render={render} />
          )
        ) : (
          render()
        )}
      </li>
    )
  }

  return (
    <ScrollArea className={cx('flex flex-1', className)}>
      {characters.length === 0 ? (
        <p className="text-size-sm text-color-text-subtle">{t('general.notice.noCharacters')}</p>
      ) : isRankingView ? (
        <RankingView
          items={characters}
          viewType={viewType}
          getItemId={(character) => character.id}
          getItemValue={getValue}
          renderItem={renderItem}
          sortItems={sortItems}
          classNames={classNames}
          draggedItem={draggedItem}
          onDropItem={handleDropItem}
          onDragEnd={() => setDraggedItem(null)}
        />
      ) : sortingConfig ? (
        <SortingView
          type={sortingConfig.type}
          items={characters}
          itemsPool={GENSHIN_CHARACTERS}
          valueStep={sortingConfig.step}
          getItemValue={(character) => sortingConfig.getValue(character, userData?.characters?.[character.id])}
          renderItem={renderItem}
          classNames={classNames}
        />
      ) : (
        <ul className={cx('flex h-fit flex-1 flex-wrap p-0!', classNames.list)}>
          {characters.map((character) => renderItem(character))}
        </ul>
      )}
    </ScrollArea>
  )
}
