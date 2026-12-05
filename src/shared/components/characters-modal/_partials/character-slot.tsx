import { Card, CSS_KEY__REDUCED_MOTION, useThemeService } from '@design-system'
import { useDraggable, useDragOperation, useDroppable } from '@dnd-kit/react'
import { type CSSObject, keyframes } from '@emotion/react'
import { faCaretLeft, faCaretRight } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { type ReactNode } from 'react'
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
  const { tokens } = useThemeService()
  const { index, avatar, tooltip, selected, onClick } = props
  const { source } = useDragOperation<SlotDragData>()
  const { ref: draggableRef, isDragging } = useDraggable<SlotDragData>({ id: index, data: { value: index } })
  const { ref: droppableRef, isDropTarget } = useDroppable<SlotDragData>({ id: index, data: { value: index } })
  const isSelected = source ? false : selected

  const getCaretCss = (dir: 'left' | 'right'): CSSObject => {
    const caretKeyframes = keyframes({
      from: {
        translate: dir === 'left' ? '2px 0' : '-2px 0',
        color: tokens.color['yellow-alpha-11'],
      },
      to: {
        translate: dir === 'left' ? '-2px 0' : '2px 0',
        color: tokens.color['yellow-alpha-12'],
      },
    })
    return {
      position: 'absolute',
      top: '50%',
      transform: 'translateY(-50%)',
      left: dir === 'left' ? '-24px' : undefined,
      right: dir === 'right' ? '-24px' : undefined,
      fontSize: '24px',
      animation: `${caretKeyframes} ${tokens.duration['xl']} ease-in-out infinite alternate`,
      [CSS_KEY__REDUCED_MOTION]: { animation: 'none' },
    }
  }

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
          className={cx(
            'bg-color-white absolute z-10 cursor-grab rounded-md',
            isDragging ? '-inset-px p-px shadow-md' : 'inset-0',
          )}
          onClick={(event) => event.detail === 0 && event.stopPropagation()}
        >
          {isDragging && <FontAwesomeIcon aria-hidden icon={faCaretLeft} css={getCaretCss('left')} />}
          {isDragging && <FontAwesomeIcon aria-hidden icon={faCaretRight} css={getCaretCss('right')} />}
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
