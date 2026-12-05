import { Card } from '@design-system'
import { useDraggable, useDragOperation, useDroppable } from '@dnd-kit/react'
import { type ReactNode } from 'react'
import { useDndAnim } from '../../../utils/use-dnd-anim'
import { SlotCorner } from './slot-corner'

export type SlotDragData = ReactDragData<number>

export interface CharacterSlotProps {
  index: number
  avatar?: ReactNode
  selected?: boolean
  tooltip?: string
  onClick?: (event: ReactMouseEvent) => void
}

export const CharacterSlot = (props: CharacterSlotProps) => {
  const { index, avatar, tooltip, selected, onClick } = props
  const { renderIcons } = useDndAnim('horizontal')
  const { source } = useDragOperation<SlotDragData>()
  const { ref: draggableRef, isDragging } = useDraggable<SlotDragData>({ id: index, data: { value: index } })
  const { ref: droppableRef, isDropTarget } = useDroppable<SlotDragData>({ id: index, data: { value: index } })
  const isSelected = source ? false : selected

  return (
    <Card
      ref={droppableRef}
      tooltip={tooltip}
      state={isSelected ? 'selected' : 'active'}
      classNames={{ surface: 'p-px!', content: 'relative' }}
      onClick={onClick}
    >
      <span className="w-md-1 bg-color-bg-skeleton aspect-square rounded-md" />
      <SlotCorner digit={String(index + 1)} selected={isSelected} />

      {avatar && (
        <span
          ref={draggableRef}
          className={cx('bg-color-white absolute z-10 rounded-md', isDragging ? '-inset-px p-px shadow-md' : 'inset-0')}
          onClick={(event) => event.detail === 0 && event.stopPropagation()}
        >
          {renderIcons(isDragging)}
          {avatar}
        </span>
      )}

      {isDropTarget && (
        <div
          className={cx(
            '-inset-xs-1 pointer-events-none absolute z-20 rounded-md',
            'bg-color-bg-dragdrop border-color-border-dragdrop border-2 border-dashed',
          )}
        />
      )}
    </Card>
  )
}
