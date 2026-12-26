import { DragIndicator, ItemList, type ItemListTokenKeys } from '@app-shared/components'
import { useDroppable } from '@dnd-kit/react'
import { type ReactNode } from 'react'
import { type ListingClassNames, type RankValue, type RenderCellProps } from '../types'
import { DraggableItem } from './draggable-item'

export interface RankingGroupData<T> {
  key: string
  label: ReactNode
  value: RankValue
  items: T[]
  bgColor?: string
}

export interface RankingGroupProps<T> {
  data: RankingGroupData<T>
  draggedItem: T | null
  renderCell: (props: RenderCellProps<T>) => ReactNode
  getItemId: (item: T) => string
  canDragItem: (item: T) => boolean
  sortItems: (items: T[]) => T[]
  tokenKeys: ItemListTokenKeys
  classNames: ListingClassNames
  onDragItem?: (item: T) => void
}

export const RankingGroup = <T,>(props: RankingGroupProps<T>) => {
  const { data, renderCell, sortItems, draggedItem, getItemId, canDragItem, tokenKeys, classNames, onDragItem } = props
  const { ref, isDropTarget } = useDroppable<ReactDropData<RankValue>>({
    id: `rank-${data.key}`,
    data: { value: data.value },
  })
  const draggedItemId = draggedItem ? getItemId(draggedItem) : null
  const isSource = data.items.some((item) => getItemId(item) === draggedItemId)
  const hasDropSpot = isSource ? false : isDropTarget
  const sortedItems =
    hasDropSpot && draggedItem
      ? sortItems([...data.items.filter((item) => getItemId(item) !== draggedItemId), draggedItem])
      : data.items

  const renderDropSpot = () => (
    <div
      className={cx(
        'pointer-events-none absolute inset-0 z-10 rounded-md',
        'bg-color-bg-dragdrop border-color-border-dragdrop border-2 border-dashed',
      )}
    />
  )

  return (
    <div ref={ref} className={cx('flex items-start items-stretch', classNames?.row)}>
      {/* RANK LABEL */}
      <div className="w-md-6 px-xs-2 border-color-border-on-glass relative flex items-start border-r">
        {data.bgColor && (
          <span className="inset-xs-1 absolute -z-10 rounded-sm" style={{ backgroundColor: data.bgColor }} />
        )}
        <div className={cx('w-full px-0!', classNames?.list)}>
          <div className={cx('flex-center flex', classNames?.row)}>{data.label}</div>
        </div>
      </div>

      {/* ITEMS */}
      <ItemList
        tokenKeys={tokenKeys}
        renderCells={(cellStyle) => {
          return sortedItems.map((item) => {
            const itemId = getItemId(item)
            const canDrag = canDragItem(item)
            const isDropSpot = hasDropSpot && itemId === draggedItemId
            return isDropSpot ? (
              // Must render item for its actual size
              renderCell({
                item,
                itemClass: 'invisible',
                cellStyle,
                cellChildren: isDropTarget && renderDropSpot(),
              })
            ) : !canDrag ? (
              renderCell({ item, cellStyle })
            ) : (
              <DraggableItem
                key={itemId}
                id={itemId}
                value={item}
                onDrag={onDragItem}
                render={(itemRef, isDragging) => {
                  return renderCell({
                    item,
                    cellStyle,
                    itemChildren: <DragIndicator direction="vertical" dragging={isDragging} />,
                    cellChildren: isDropTarget && isDragging && renderDropSpot(),
                    ref: itemRef,
                  })
                }}
              />
            )
          })
        }}
        className={cx('flex-1', classNames?.list)}
      />
    </div>
  )
}
