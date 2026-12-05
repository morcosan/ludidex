import { useDraggable } from '@dnd-kit/react'
import { useEffect, type ReactNode } from 'react'

interface DraggableItemProps<T> {
  id: string | number
  value: T
  onDrag?: (value: T) => void
  render: (ref: (element: Element | null) => void) => ReactNode
}

export const DraggableItem = <T,>(props: DraggableItemProps<T>) => {
  const { id, value, onDrag, render } = props
  const { ref, isDragging } = useDraggable<ReactDragData<T>>({
    id,
    data: { value },
  })

  useEffect(() => {
    if (isDragging) onDrag?.(value)
  }, [isDragging, onDrag, value])

  return render(ref)
}