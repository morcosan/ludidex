import { CharacterItem } from '@app-shared/components'
import { CHARACTER_STATUSES, RATING_VALUES, TIER_LIST_VALUES } from '@app-shared/data'
import { type CharacterData, type CharacterLabel, type ItemSize } from '@app-shared/state/types'
import { useUserDataStore } from '@app-shared/state/use-user-data'
import { useUserSettingsStore } from '@app-shared/state/use-user-settings'
import { useCharacterLabel } from '@app-shared/utils/use-character-label'
import { type ViewType } from '@app-shared/utils/use-view-options'
import { formatInteger } from '@app-shared/utils/various'
import { ScrollArea } from '@design-system'
import { useTranslation } from 'react-i18next'
import { RankingView } from '../../_shared/ranking-view'
import { SortingView } from '../../_shared/sorting-view'
import { type ListingClassNames, type RankValue, type RenderItemParam } from '../../_shared/types'
import {
  CHAR_TIER_KEYS_BY_VIEW,
  CHAR_VIEW_CONFIGS,
  type CharSortViewType,
  type CharTierViewType,
  type CharViewType,
} from '../_config'

interface CharacterListingProps extends ReactProps {
  characters: CharacterData[]
  charactersPool: CharacterData[]
  viewType: CharViewType
  sortItems: (items: CharacterData[]) => CharacterData[]
  selectedItemId?: string
  search?: string
  onClickItem?: (character: CharacterData) => void
}

export const CharacterListing = (props: CharacterListingProps) => {
  const { characters, charactersPool, viewType, sortItems, selectedItemId, search, className, onClickItem } = props
  const { t } = useTranslation()
  const setGenshinCharacter = useUserDataStore((state) => state.setGenshinCharacter)
  const userSettings = useUserSettingsStore((state) => state.userSettings)
  const { getCharLabel } = useCharacterLabel()

  const isRankingView = viewType.startsWith('tier-') || viewType === 'rating' || viewType === 'status'
  const isSortingView = viewType.startsWith('sort-')
  const sortingConfig = isSortingView ? CHAR_VIEW_CONFIGS[viewType as CharSortViewType] : undefined

  const classNamesBySize: Record<ItemSize, ListingClassNames> = {
    sm: { list: 'gap-xs-3 p-xs-3', row: 'min-h-md-1' },
    md: { list: 'gap-xs-4 p-xs-4', row: 'min-h-md-4' },
    lg: { list: 'gap-xs-6 p-xs-6', row: 'min-h-md-6' },
  }
  const classNames = classNamesBySize[userSettings.charItemSize]

  const getItemValue = (character: CharacterData, viewType: ViewType) => {
    if (viewType === 'rating') return character.rating
    if (viewType === 'status') return character.status
    const tierListKey = CHAR_TIER_KEYS_BY_VIEW[viewType as CharTierViewType]
    return tierListKey ? character.tierLists?.[tierListKey] : undefined
  }

  const getSortCharLabel = (character: CharacterData, existingLabel: CharacterLabel | null): string | undefined => {
    if (!viewType.startsWith('sort-')) return undefined

    const config = CHAR_VIEW_CONFIGS[viewType as CharSortViewType]
    if (config.label === existingLabel) return undefined

    const value = config.getValue(character)
    if (value === undefined) return undefined

    const formattedValue = `${formatInteger(value, config.step >= 1_000)}${config.type === 'percent' ? '%' : ''}`
    if (viewType === 'sort-level') return t('game.format.level', { value: formattedValue })
    if (viewType === 'sort-consts') return t('game.format.constellation', { value: formattedValue })
    if (viewType === 'sort-talents') {
      const { attackLv, skillLv, burstLv } = character.talents ?? {}
      return t('game.format.talents', { v1: attackLv ?? '--', v2: skillLv ?? '--', v3: burstLv ?? '--' })
    }
    if (viewType === 'sort-hp') return t('game.format.hp', { value: formattedValue })
    if (viewType === 'sort-atk') return t('game.format.atk', { value: formattedValue })
    if (viewType === 'sort-def') return t('game.format.def', { value: formattedValue })
    if (viewType === 'sort-em') return t('game.format.em', { value: formattedValue })
    if (viewType === 'sort-er') return t('game.format.er', { value: formattedValue })
    if (viewType === 'sort-crit-rate') return t('game.format.critRate', { value: formattedValue })
    if (viewType === 'sort-crit-dmg') return t('game.format.critDmg', { value: formattedValue })
    if (viewType === 'sort-base-attack') return t('game.format.baseAttack', { value: formattedValue })
  }

  const handleDropItem = (character: CharacterData, newValue: RankValue) => {
    if (viewType === 'rating') {
      const rating = RATING_VALUES.find((rating) => rating === newValue)
      setGenshinCharacter(character.id, { ...character, rating })
      return
    }

    if (viewType === 'status') {
      const status = CHARACTER_STATUSES.find((status) => status === newValue)
      setGenshinCharacter(character.id, { ...character, status })
      return
    }

    const tierListKey = CHAR_TIER_KEYS_BY_VIEW[viewType as CharTierViewType]
    if (tierListKey) {
      const tierListValue = TIER_LIST_VALUES.find((tier) => tier === newValue)
      const tierLists = { ...character.tierLists, [tierListKey]: tierListValue }
      setGenshinCharacter(character.id, { ...character, tierLists })
    }
  }

  const renderItem = ({ item, ref, className, children }: RenderItemParam<CharacterData>) => (
    <CharacterItem
      ref={ref}
      character={item}
      selected={selectedItemId === item.id}
      size={userSettings.charItemSize}
      labelTop={
        userSettings.charLabelTop
          ? getCharLabel(item, userSettings.charLabelTop)
          : getSortCharLabel(item, userSettings.charLabelBottom)
      }
      labelBottom={
        userSettings.charLabelBottom
          ? getCharLabel(item, userSettings.charLabelBottom)
          : userSettings.charLabelTop
            ? getSortCharLabel(item, userSettings.charLabelTop)
            : undefined
      }
      search={search}
      className={className}
      onClick={onClickItem}
    >
      {children}
    </CharacterItem>
  )

  const getRenderAxisFn = () => {
    if (viewType === 'sort-level') {
      return (value: number) => t('game.format.level', { value: formatInteger(value) })
    }
    if (viewType === 'sort-consts') {
      return (value: number) => (
        <span className="font-family-mono">{t('game.format.constellation', { value: formatInteger(value) })}</span>
      )
    }
    if (viewType === 'sort-talents') {
      return (value: number) => (
        <span className="font-family-mono">{t('game.format.talentsAxis', { v: formatInteger(value / 3) })}</span>
      )
    }
    return undefined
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
          getItemValue={getItemValue}
          canDragItem={() => true}
          renderItem={renderItem}
          sortItems={sortItems}
          classNames={classNames}
          onDropItem={handleDropItem}
        />
      ) : sortingConfig ? (
        <SortingView
          type={sortingConfig.type}
          items={characters}
          itemsPool={charactersPool}
          valueStep={sortingConfig.step}
          maxValue={sortingConfig.maxValue}
          getItemId={(character) => character.id}
          getItemValue={(character) => sortingConfig.getValue(character)}
          renderItem={(character) => renderItem({ item: character })}
          renderAxis={getRenderAxisFn()}
          classNames={classNames}
        />
      ) : (
        <ul className={cx('flex h-fit flex-1 flex-wrap p-0!', classNames.list)}>
          {characters.map((character) => (
            <li key={character.id}>{renderItem({ item: character })}</li>
          ))}
        </ul>
      )}
    </ScrollArea>
  )
}
