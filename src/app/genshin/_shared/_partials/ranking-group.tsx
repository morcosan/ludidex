import { useDroppable } from '@dnd-kit/react'
import { type ReactNode } from 'react'
import { type ListingClassNames, type RankValue } from '../types'

export interface GroupData<T> {
  key: string
  label: ReactNode
  value: RankValue
  items: T[]
  bgColor?: string
}

export interface RankingGroupProps<T> {
  data: GroupData<T>
  renderItem: (item: T, ghost?: ReactNode) => ReactNode
  getItemId: (item: T) => string
  sortItems: (items: T[]) => T[]
  draggedItem: T | null
  classNames?: ListingClassNames
}

export const RankingGroup = <T,>(props: RankingGroupProps<T>) => {
  const { data, classNames, renderItem, sortItems, draggedItem, getItemId } = props
  const { ref, isDropTarget } = useDroppable<ReactDropData<RankValue>>({
    id: `rank-${data.key}`,
    data: { value: data.value },
  })
  const isSource = draggedItem && data.items.some((item) => getItemId(item) === getItemId(draggedItem))
  const ghostItem = isDropTarget && !isSource ? draggedItem : null
  const ghostItemId = ghostItem ? getItemId(ghostItem) : null
  const sortedItems = sortItems(
    ghostItem ? [...data.items.filter((item) => getItemId(item) !== ghostItemId), ghostItem] : data.items,
  )

  const ghostOverlay = (
    <div
      className={cx(
        'pointer-events-none absolute inset-0 rounded-md',
        'bg-color-bg-dragdrop border-color-border-dragdrop border-2 border-dashed',
      )}
    />
  )

  return (
    <div ref={ref} className={cx('flex items-start items-stretch', classNames?.row)}>
      {/* TIER LABEL */}
      <div className="w-md-6 px-xs-2 border-color-border-on-glass relative flex items-start border-r">
        {data.bgColor && (
          <span className="inset-xs-1 absolute -z-10 rounded-sm" style={{ backgroundColor: data.bgColor }} />
        )}
        <div className={cx('w-full px-0!', classNames?.list)}>
          <div className={cx('flex-center flex', classNames?.row)}>{data.label}</div>
        </div>
      </div>

      <div className="relative flex-1">
        {/* HIGHLIGHT */}
        {isDropTarget && (
          <div
            className={cx(
              'inset-xs-0 pointer-events-none absolute rounded-sm',
              'bg-color-bg-dragdrop border-color-border-dragdrop border-2 border-dashed',
            )}
          />
        )}
        {/* ITEMS */}
        <ul className={cx('flex h-fit flex-1 flex-wrap', classNames?.list)}>
          {sortedItems.map((item) => renderItem(item, getItemId(item) === ghostItemId ? ghostOverlay : undefined))}
        </ul>
      </div>
    </div>
  )
}
