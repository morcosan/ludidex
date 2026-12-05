import { RatingIcon, StatusIcon } from '@app-shared/components'
import {
  CHARACTER_STATUSES,
  RATING_COLORS,
  RATING_LABELS,
  RATING_VALUES,
  STATUS_COLORS,
  TIER_LIST_COLORS,
  TIER_LIST_LABELS,
  TIER_LIST_VALUES,
} from '@app-shared/data'
import { useUserDataStore } from '@app-shared/state/use-user-data'
import { type ViewType } from '@app-shared/utils/use-view-options'
import { DND_SENSORS, withAlpha } from '@app-shared/utils/various'
import { DragDropProvider, type DragEndEvent } from '@dnd-kit/react'
import { useState, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { RankingGroup, type GroupData } from './_partials/ranking-group'
import { type ListingClassNames, type RankValue } from './types'

export interface RankingViewProps<T> {
  items: T[]
  viewType: ViewType
  getItemId: (item: T) => string
  getItemValue: (item: T, viewType: ViewType) => RankValue
  canDragItem: (item: T) => boolean
  renderItem: (item: T, ref?: (element: Element | null) => void, className?: string) => ReactNode
  sortItems: (items: T[]) => T[]
  classNames?: ListingClassNames
  onDropItem?: (item: T, value: RankValue) => void
}

export const RankingView = <T,>(props: RankingViewProps<T>) => {
  const {
    items,
    viewType,
    getItemId,
    getItemValue,
    canDragItem,
    renderItem,
    sortItems,
    classNames,
    onDropItem, //
  } = props
  const [draggedItem, setDraggedItem] = useState<T | null>(null)
  const { t } = useTranslation()
  const preferences = useUserDataStore((state) => state.userData?.preferences)
  const ratingLabels = { ...RATING_LABELS, ...preferences?.ratingLabels }
  const tierListLabels = { ...TIER_LIST_LABELS, ...preferences?.tierListLabels }

  const getNoTierData = (key: string): GroupData<T> => ({
    key,
    label: <span>--</span>,
    value: undefined,
    items: items.filter((item) => {
      const value = getItemValue(item, viewType)
      return value === undefined || value === null
    }),
  })

  const getRatingGroups = (): GroupData<T>[] => [
    ...RATING_VALUES.map((value): GroupData<T> => ({
      key: String(value),
      label: renderLabel(<RatingIcon value={value} large />, ratingLabels[value]),
      value,
      items: items.filter((item) => getItemValue(item, 'rating') === value),
      bgColor: withAlpha(RATING_COLORS[value], 0.7),
    })),
    getNoTierData('no-rating'),
  ]

  const getStatusGroups = (): GroupData<T>[] => [
    ...CHARACTER_STATUSES.map((status): GroupData<T> => ({
      key: status,
      label: renderLabel(<StatusIcon value={status} large className="text-color-white!" />, t(`game.label.${status}`)),
      value: status,
      items: items.filter((item) => getItemValue(item, 'status') === status),
      bgColor: withAlpha(STATUS_COLORS[status], 0.6),
    })),
    getNoTierData('no-status'),
  ]

  const getTierGroups = (): GroupData<T>[] => [
    ...TIER_LIST_VALUES.map((value): GroupData<T> => ({
      key: value,
      label: renderLabel(
        <span className="text-size-xxl mt-xs-1 ml-[-0.15em] leading-1 tracking-[-0.15em]">{value}</span>,
        tierListLabels[value],
      ),
      value,
      items: items.filter((item) => getItemValue(item, viewType) === value),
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
    if (getItemValue(item, viewType) === value) return

    onDropItem?.(item, value)
  }

  const groups = viewType === 'rating' ? getRatingGroups() : viewType === 'status' ? getStatusGroups() : getTierGroups()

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
            renderItem={renderItem}
            sortItems={sortItems}
            classNames={classNames}
            onDragItem={setDraggedItem}
          />
        ))}
      </div>
    </DragDropProvider>
  )
}
