import { type ReactNode } from 'react'

export const useItemBase = () => {
  const renderLabel = (label: ReactNode, type: 'top' | 'bottom' | 'sorting') => {
    const rootClass = cx(
      'absolute z-10 flex',
      type !== 'sorting' && 'right-xs-1 left-px',
      type === 'sorting' && '-top-xs-0 -inset-x-px -translate-y-full',
      type === 'top' && 'top-px',
      type === 'bottom' && 'bottom-px',
    )
    const textClass = cx(
      'px-xs-1 py-xs-0 max-w-full rounded-xs',
      'text-size-xxs truncate leading-1',
      type !== 'sorting' && 'bg-color-white-alpha-15 font-weight-md',
      type === 'sorting' && 'bg-color-black-alpha-9 text-color-text-inverse font-weight-sm',
      type === 'top' && 'rounded-tl-sm',
      type === 'bottom' && 'rounded-bl-sm',
    )

    return label ? (
      <span className={rootClass}>
        <span className={textClass}>{label}</span>
      </span>
    ) : undefined
  }

  const renderTopLabel = (label: ReactNode) => renderLabel(label, 'top')
  const renderBotLabel = (label: ReactNode) => renderLabel(label, 'bottom')
  const renderSortLabel = (label: ReactNode) => renderLabel(label, 'sorting')

  return { renderTopLabel, renderBotLabel, renderSortLabel }
}
