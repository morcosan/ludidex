import { Feedback } from '@dnd-kit/dom'
import { useDraggable } from '@dnd-kit/react'
import { useEffect, type ReactNode } from 'react'

interface DraggableItemProps<T> {
  id: string | number
  value: T
  render: (ref: (element: Element | null) => void, dragging: boolean) => ReactNode
  onDrag?: (value: T) => void
}

export const DraggableItem = <T,>(props: DraggableItemProps<T>) => {
  const { id, value, render, onDrag } = props
  const { ref, isDragging } = useDraggable<ReactDragData<T>>({
    id,
    data: { value },
    plugins: [Feedback.configure({ feedback: 'clone' })],
  })

  useEffect(() => {
    if (isDragging) onDrag?.(value)
  }, [isDragging, onDrag, value])

  return render(ref, isDragging)
}
