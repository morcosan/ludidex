import { CharacterItem } from '@app-shared/components'
import { CHARACTER_STATUSES, RATING_VALUES, TIER_LIST_VALUES } from '@app-shared/data'
import { type CharacterData, type ItemSize } from '@app-shared/state/types'
import { useUserDataStore } from '@app-shared/state/use-user-data'
import { useUserLocalPrefsStore } from '@app-shared/state/use-user-local-prefs'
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
  const userSettings = useUserLocalPrefsStore((state) => state.userSettings)
  const { computeLabel } = useCharacterLabel()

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

  const computeSortLabel = (character: CharacterData): string => {
    if (!sortingConfig) return ''

    const { step, type, getValue } = sortingConfig
    const value = getValue(character)
    if (value === undefined) return ''

    const formattedValue = `${formatInteger(value, step >= 1_000)}${type === 'percent' ? '%' : ''}`

    if (viewType === 'sort-level') return t('genshin.format.level', { value: formattedValue })
    if (viewType === 'sort-consts') return t('genshin.format.constellation', { value: formattedValue })
    if (viewType === 'sort-talents') {
      const { attackLv, skillLv, burstLv } = character.stats ?? {}
      return t('genshin.format.talents', { v1: attackLv ?? '--', v2: skillLv ?? '--', v3: burstLv ?? '--' })
    }
    if (viewType === 'sort-hp') return t('genshin.format.hp', { value: formattedValue })
    if (viewType === 'sort-atk') return t('genshin.format.atk', { value: formattedValue })
    if (viewType === 'sort-def') return t('genshin.format.def', { value: formattedValue })
    if (viewType === 'sort-em') return t('genshin.format.em', { value: formattedValue })
    if (viewType === 'sort-er') return t('genshin.format.er', { value: formattedValue })
    if (viewType === 'sort-crit-rate') return t('genshin.format.critRate', { value: formattedValue })
    if (viewType === 'sort-crit-dmg') return t('genshin.format.critDmg', { value: formattedValue })
    if (viewType === 'sort-base-attack') return t('genshin.format.baseAttack', { value: formattedValue })
    return ''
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
      topLabel={computeLabel(item, userSettings.charLabelTop)}
      botLabel={computeLabel(item, userSettings.charLabelBottom)}
      sortLabel={computeSortLabel(item)}
      search={search}
      className={className}
      onClick={onClickItem}
    >
      {children}
    </CharacterItem>
  )

  const getRenderAxisFn = () => {
    if (viewType === 'sort-level') {
      return (value: number) => t('genshin.format.level', { value: formatInteger(value) })
    }
    if (viewType === 'sort-consts') {
      return (value: number) => (
        <span className="font-family-mono">{t('genshin.format.constellation', { value: formatInteger(value) })}</span>
      )
    }
    if (viewType === 'sort-talents') {
      return (value: number) => (
        <span className="font-family-mono">{t('genshin.format.talentsAxis', { v: formatInteger(value / 3) })}</span>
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
          getItemId={(char) => char.id}
          getItemValue={getItemValue}
          canDragItem={() => true}
          renderItem={renderItem}
          sortItems={sortItems}
          classNames={classNames}
          onDropItem={handleDropItem}
        />
      ) : sortingConfig ? (
        <SortingView
          type={sortingConfig.type || 'default'}
          items={characters}
          itemsPool={charactersPool}
          valueStep={sortingConfig.step}
          maxValue={sortingConfig.maxValue}
          getItemId={(char) => char.id}
          getItemValue={(char) => sortingConfig.getValue(char)}
          renderItem={(char) => renderItem({ item: char })}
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
