import { RatingIcon, StatusIcon, type ItemListTokenKeys } from '@app-shared/components'
import {
  CHARACTER_STATUS_COLORS,
  CHARACTER_STATUSES,
  RATING_COLORS,
  RATING_VALUES,
  TIER_LIST_COLORS,
  TIER_LIST_VALUES,
} from '@app-shared/data'
import { useUserDataStore } from '@app-shared/state/use-user-data'
import { useRankingLabels } from '@app-shared/utils/use-ranking-labels'
import { DND_SENSORS, withAlpha } from '@app-shared/utils/various'
import { DragDropProvider, type DragEndEvent } from '@dnd-kit/react'
import { useState, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { RankingGroup, type RankingGroupData } from './_partials/ranking-group'
import { type ListingClassNames, type RankValue, type RenderCellProps } from './types'
import { type ViewId } from './view-nav-utils'

export interface RankingViewProps<T> {
  items: T[]
  viewId: ViewId
  getItemId: (item: T) => string
  getItemValue: (item: T, viewId: ViewId) => RankValue
  canDragItem: (item: T) => boolean
  renderCell: (props: RenderCellProps<T>) => ReactNode
  sortItems: (items: T[]) => T[]
  tokenKeys: ItemListTokenKeys
  classNames: ListingClassNames
  onDropItem?: (item: T, value: RankValue) => void
}

export const RankingView = <T,>(props: RankingViewProps<T>) => {
  const {
    items,
    viewId,
    getItemId,
    getItemValue,
    canDragItem,
    renderCell,
    sortItems,
    tokenKeys,
    classNames,
    onDropItem, //
  } = props
  const [draggedItem, setDraggedItem] = useState<T | null>(null)
  const { t } = useTranslation()
  const userPrefs = useUserDataStore((state) => state.userData?.preferences)
  const { ratingLabels, tierListLabels } = useRankingLabels(userPrefs)

  const getNoTierData = (key: string): RankingGroupData<T> => ({
    key,
    label: <span>--</span>,
    value: undefined,
    items: items.filter((item) => {
      const value = getItemValue(item, viewId)
      return value === undefined || value === null
    }),
  })

  const getRatingGroups = () => [
    ...RATING_VALUES.map((value): RankingGroupData<T> => ({
      key: String(value),
      label: renderLabel(<RatingIcon value={value} large />, ratingLabels[value]),
      value,
      items: items.filter((item) => getItemValue(item, 'rating') === value),
      bgColor: withAlpha(RATING_COLORS[value], 0.7),
    })),
    getNoTierData('no-rating'),
  ]

  const getStatusGroups = () => [
    ...CHARACTER_STATUSES.map((status): RankingGroupData<T> => ({
      key: status,
      label: renderLabel(
        <StatusIcon value={status} large className="text-color-white!" />,
        t(`genshin.status.${status}`),
      ),
      value: status,
      items: items.filter((item) => getItemValue(item, 'status') === status),
      bgColor: withAlpha(CHARACTER_STATUS_COLORS[status], 0.6),
    })),
    getNoTierData('no-status'),
  ]

  const getTierGroups = () => [
    ...TIER_LIST_VALUES.map((value): RankingGroupData<T> => ({
      key: value,
      label: renderLabel(
        <span className="text-size-xxl mt-xs-1 ml-[-0.15em] leading-1 tracking-[-0.15em]">{value}</span>,
        tierListLabels[value],
      ),
      value,
      items: items.filter((item) => getItemValue(item, viewId) === value),
      bgColor: withAlpha(TIER_LIST_COLORS[value], 0.8),
    })),
    getNoTierData('no-tier'),
  ]

  const renderLabel = (icon: ReactNode, text: string) => (
    <span className="gap-y-xs-0 text-color-white font-weight-lg flex flex-col items-center text-center text-shadow-md">
      {icon}
      <span className="text-size-xs leading-sm tracking-wider">{text}</span>
    </span>
  )

  const handleDragEnd = (event: DragEndEvent) => {
    setDraggedItem(null)

    const { source, target } = event.operation
    if (event.canceled || !source || !target) return

    const { value: item } = source.data as ReactDragData<T>
    const { value } = target.data as ReactDropData<RankValue>
    if (getItemValue(item, viewId) === value) return

    onDropItem?.(item, value)
  }

  const groups = viewId === 'rating' ? getRatingGroups() : viewId === 'status' ? getStatusGroups() : getTierGroups()

  return (
    <DragDropProvider sensors={DND_SENSORS} onDragEnd={handleDragEnd}>
      <div className="divide-color-border-on-glass flex h-fit w-full flex-col divide-y">
        {groups.map((group) => (
          <RankingGroup
            key={group.key}
            data={group}
            draggedItem={draggedItem}
            getItemId={getItemId}
            canDragItem={canDragItem}
            renderCell={renderCell}
            sortItems={sortItems}
            tokenKeys={tokenKeys}
            classNames={classNames}
            onDragItem={setDraggedItem}
          />
        ))}
      </div>
    </DragDropProvider>
  )
}
