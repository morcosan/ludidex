import { useDroppable } from '@dnd-kit/react'
import { type ReactNode } from 'react'
import { useDndAnim } from '@app-shared/utils/use-dnd-anim'
import { type ListingClassNames, type RankValue } from '../types'
import { DraggableItem } from './draggable-item'

export interface GroupData<T> {
  key: string
  label: ReactNode
  value: RankValue
  items: T[]
  bgColor?: string
}

export interface RankingGroupProps<T> {
  data: GroupData<T>
  draggedItem: T | null
  renderItem: (item: T, ref?: (element: Element | null) => void, className?: string) => ReactNode
  getItemId: (item: T) => string
  canDragItem: (item: T) => boolean
  sortItems: (items: T[]) => T[]
  classNames?: ListingClassNames
  onDragItem?: (item: T) => void
}

export const RankingGroup = <T,>(props: RankingGroupProps<T>) => {
  const { data, classNames, renderItem, sortItems, draggedItem, getItemId, canDragItem, onDragItem } = props
  const { renderIcons } = useDndAnim('vertical')
  const { ref, isDropTarget } = useDroppable<ReactDropData<RankValue>>({
    id: `rank-${data.key}`,
    data: { value: data.value },
  })
  const draggedItemId = draggedItem ? getItemId(draggedItem) : null
  const isSource = data.items.some((item) => getItemId(item) === draggedItemId)
  const hasGhost = isSource ? false : isDropTarget
  const sortedItems =
    hasGhost && draggedItem
      ? sortItems([...data.items.filter((item) => getItemId(item) !== draggedItemId), draggedItem])
      : data.items

  const renderPlaceholder = () => (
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

      {/* ITEMS */}
      <ul className={cx('flex h-fit flex-1 flex-wrap', classNames?.list)}>
        {sortedItems.map((item) => {
          const itemId = getItemId(item)
          const isGhost = hasGhost && itemId === draggedItemId
          const canDrag = canDragItem(item)
          return (
            <li key={itemId} className="relative">
              {isGhost ? (
                renderItem(item, undefined, 'invisible')
              ) : !canDrag ? (
                renderItem(item)
              ) : (
                <DraggableItem
                  id={itemId}
                  value={item}
                  onDrag={onDragItem}
                  render={(itemRef, isDragging) => (
                    <>
                      <div ref={itemRef} className="relative">
                        {renderItem(item)}
                        {renderIcons(isDragging)}
                      </div>
                      {isDropTarget && isDragging && renderPlaceholder()}
                    </>
                  )}
                />
              )}
              {isDropTarget && isGhost && renderPlaceholder()}
            </li>
          )
        })}
      </ul>
    </div>
  )
}
