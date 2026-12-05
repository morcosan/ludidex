export const DragDropPlaceholder = () => (
  <div
    className={cx(
      'pointer-events-none absolute inset-0 rounded-md',
      'bg-color-bg-dragdrop border-color-border-dragdrop border-2 border-dashed',
    )}
  />
)
