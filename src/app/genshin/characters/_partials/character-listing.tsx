import { CharacterItem, ItemList, type ItemListTokenKeys } from '@app-shared/components'
import { CHARACTER_STATUSES, RATING_VALUES, TIER_LIST_VALUES } from '@app-shared/data'
import { type CharacterData, type ItemSize } from '@app-shared/state/types'
import { useUserDataStore } from '@app-shared/state/use-user-data'
import { useUserLocalPrefsStore } from '@app-shared/state/use-user-local-prefs'
import { useCharacterLabel } from '@app-shared/utils/use-character-label'
import { formatInteger } from '@app-shared/utils/various'
import { ScrollArea } from '@design-system'
import { useTranslation } from 'react-i18next'
import { RankingView } from '../../_shared/ranking-view'
import { SortingView } from '../../_shared/sorting-view'
import { type ListingClassNames, type RankValue, type RenderCellProps } from '../../_shared/types'
import { useViewNavContext } from '../../_shared/view-nav-provider'
import { type ViewId } from '../../_shared/view-nav-utils'
import {
  PAGE_VIEW_CONFIGS,
  TIER_KEYS_BY_PAGE_VIEW,
  type PageViewId,
  type SortPageViewId,
  type TierPageViewId,
} from '../_config'

interface CharacterListingProps {
  characters: CharacterData[]
  charactersPool: CharacterData[]
  sortItems: (items: CharacterData[]) => CharacterData[]
  selectedItemId?: string
  search?: string
  centered?: boolean
  onClickItem?: (character: CharacterData) => void
}

export const CharacterListing = (props: CharacterListingProps) => {
  const { characters, charactersPool, sortItems, selectedItemId, search, centered, onClickItem } = props
  const { viewId } = useViewNavContext<PageViewId>()
  const { t } = useTranslation()
  const setGenshinCharacter = useUserDataStore((state) => state.setGenshinCharacter)
  const userSettings = useUserLocalPrefsStore((state) => state.userSettings)
  const { computeLabel } = useCharacterLabel()

  const isRankingView = viewId.startsWith('tier-') || viewId === 'rating' || viewId === 'status'
  const isSortingView = viewId.startsWith('sort-')
  const sortingConfig = isSortingView ? PAGE_VIEW_CONFIGS[viewId as SortPageViewId] : undefined

  const tokenKeysBySize: Record<ItemSize, ItemListTokenKeys> = {
    sm: { itemWidth: 'md-2', minGap: 'xs-2', maxGap: 'xs-3' },
    md: { itemWidth: 'md-3', minGap: 'xs-3', maxGap: 'xs-5' },
    lg: { itemWidth: 'md-4', minGap: 'xs-4', maxGap: 'xs-6' },
  }
  const classNamesBySize: Record<ItemSize, ListingClassNames> = {
    sm: { list: 'p-xs-3', row: 'min-h-md-2' },
    md: { list: 'p-xs-5', row: 'min-h-md-4' },
    lg: { list: 'p-xs-6', row: 'min-h-md-6' },
  }
  const tokenKeys = tokenKeysBySize[userSettings.charItemSize]
  const classNames = classNamesBySize[userSettings.charItemSize]

  const getItemValue = (character: CharacterData, viewId: ViewId) => {
    if (viewId === 'rating') return character.rating
    if (viewId === 'status') return character.status
    const tierListKey = TIER_KEYS_BY_PAGE_VIEW[viewId as TierPageViewId]
    return tierListKey ? character.tierLists?.[tierListKey] : undefined
  }

  const computeSortLabel = (character: CharacterData): string => {
    if (!sortingConfig) return ''

    const { step, type, getValue } = sortingConfig
    const value = getValue(character)
    if (value === undefined) return ''

    const formattedValue = `${formatInteger(value, step >= 1_000)}${type === 'percent' ? '%' : ''}`

    if (viewId === 'sort-stats-level') return t('genshin.format.level', { value: formattedValue })
    if (viewId === 'sort-stats-consts') return t('genshin.format.constellation', { value: formattedValue })
    if (viewId === 'sort-stats-talents') {
      const { attackLv, skillLv, burstLv } = character.stats ?? {}
      return t('genshin.format.talents', { v1: attackLv ?? '--', v2: skillLv ?? '--', v3: burstLv ?? '--' })
    }
    if (viewId === 'sort-stats-hp') return t('genshin.format.hp', { value: formattedValue })
    if (viewId === 'sort-stats-atk') return t('genshin.format.atk', { value: formattedValue })
    if (viewId === 'sort-stats-def') return t('genshin.format.def', { value: formattedValue })
    if (viewId === 'sort-stats-em') return t('genshin.format.em', { value: formattedValue })
    if (viewId === 'sort-stats-er') return t('genshin.format.er', { value: formattedValue })
    if (viewId === 'sort-stats-crit-rate') return t('genshin.format.critRate', { value: formattedValue })
    if (viewId === 'sort-stats-crit-dmg') return t('genshin.format.critDmg', { value: formattedValue })
    if (viewId === 'sort-stats-base-attack') return t('genshin.format.baseAttack', { value: formattedValue })
    return ''
  }

  const handleDropItem = (character: CharacterData, newValue: RankValue) => {
    if (viewId === 'rating') {
      const rating = RATING_VALUES.find((rating) => rating === newValue)
      setGenshinCharacter(character.id, { ...character, rating })
      return
    }

    if (viewId === 'status') {
      const status = CHARACTER_STATUSES.find((status) => status === newValue)
      setGenshinCharacter(character.id, { ...character, status })
      return
    }

    const tierListKey = TIER_KEYS_BY_PAGE_VIEW[viewId as TierPageViewId]
    if (tierListKey) {
      const tierListValue = TIER_LIST_VALUES.find((tier) => tier === newValue)
      const tierLists = { ...character.tierLists, [tierListKey]: tierListValue }
      setGenshinCharacter(character.id, { ...character, tierLists })
    }
  }

  const renderCell = (param: RenderCellProps<CharacterData>) => (
    <li key={param.item.id} className={cx('relative', param.cellClass)} style={param.cellStyle}>
      {param.cellChildren}
      <CharacterItem
        ref={param.ref}
        character={param.item}
        selected={selectedItemId === param.item.id}
        size={userSettings.charItemSize}
        topLabel={computeLabel(param.item, userSettings.charLabelTop)}
        botLabel={computeLabel(param.item, userSettings.charLabelBottom)}
        sortLabel={computeSortLabel(param.item)}
        search={search}
        className={param.itemClass}
        onClick={onClickItem}
      >
        {param.itemChildren}
      </CharacterItem>
    </li>
  )

  const getRenderAxisFn = () => {
    if (viewId === 'sort-stats-level') {
      return (value: number) => t('genshin.format.level', { value: formatInteger(value) })
    }
    if (viewId === 'sort-stats-consts') {
      return (value: number) => (
        <span className="font-family-mono">{t('genshin.format.constellation', { value: formatInteger(value) })}</span>
      )
    }
    if (viewId === 'sort-stats-talents') {
      return (value: number) => (
        <span className="font-family-mono">{t('genshin.format.talentsAxis', { v: formatInteger(value / 3) })}</span>
      )
    }
    return undefined
  }

  return (
    <ScrollArea className="flex h-full">
      {characters.length === 0 ? (
        <p className="text-size-sm text-color-text-subtle">{t('genshin.notice.noCharacters')}</p>
      ) : isRankingView ? (
        <RankingView
          items={characters}
          viewId={viewId}
          getItemId={(char) => char.id}
          getItemValue={getItemValue}
          canDragItem={() => true}
          renderCell={renderCell}
          sortItems={sortItems}
          tokenKeys={tokenKeys}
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
          getItemValue={(char) => sortingConfig.getValue(char)}
          renderCell={renderCell}
          renderAxis={getRenderAxisFn()}
          tokenKeys={tokenKeys}
          classNames={classNames}
        />
      ) : (
        <ItemList
          tokenKeys={tokenKeys}
          renderCells={(cellStyle) => characters.map((char) => renderCell({ item: char, cellStyle }))}
          centered={centered}
        />
      )}
    </ScrollArea>
  )
}
