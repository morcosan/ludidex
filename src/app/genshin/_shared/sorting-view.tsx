import { formatInteger, formatTime, isTimerFailed, roundValue } from '@app-shared/utils/various'
import { Fragment, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { type ListingClassNames } from './types'

interface SortGroup<T> {
  key: string
  value: number
  items: T[]
}

interface SortedItem<T> {
  item: T
  value: number
}

interface SortingViewProps<T> {
  type: 'default' | 'percent' | 'timer'
  items: T[]
  itemsPool: T[]
  valueStep: number
  getItemId: (item: T) => string
  getItemValue: (item: T) => number | undefined
  renderItem: (item: T) => ReactNode
  renderAxis?: (value: number) => ReactNode
  maxValue?: number
  sortOrder?: 'asc' | 'desc'
  classNames?: ListingClassNames
}

export const SortingView = <T,>(props: SortingViewProps<T>) => {
  const {
    type = 'default',
    items,
    itemsPool,
    valueStep,
    getItemId,
    getItemValue,
    renderItem,
    renderAxis,
    maxValue,
    sortOrder = 'desc',
    classNames,
  } = props
  const { t } = useTranslation()

  const poolValues = itemsPool.map((item) => ({ item, value: getItemValue(item) }))
  const sortedPool = poolValues
    .filter(
      (entry): entry is SortedItem<T> => entry.value !== undefined && !(type === 'timer' && isTimerFailed(entry.value)),
    )
    .toSorted((itemA, itemB) => (sortOrder === 'asc' ? itemA.value - itemB.value : itemB.value - itemA.value))

  const poolGroups = sortedPool.reduce<SortGroup<T>[]>((result, { item, value }) => {
    const stepValue = roundValue(value, 'down', valueStep)
    const groupValue = sortOrder === 'asc' ? roundValue(value, 'up', valueStep) : stepValue + valueStep
    const lastGroup = result.at(-1)

    if (lastGroup?.value === groupValue) lastGroup.items.push(item)
    else result.push({ key: String(groupValue), value: groupValue, items: [item] })

    return result
  }, [])

  const lastValue = sortedPool.at(-1)?.value
  const endValue =
    lastValue === undefined
      ? 0
      : sortOrder === 'asc'
        ? roundValue(lastValue, 'down', valueStep) + valueStep
        : Math.min(0, roundValue(lastValue, 'down', valueStep))

  const visibleItems = new Set(items)
  const itemGroups = poolGroups.map((group) => ({
    ...group,
    items: group.items.filter((item) => visibleItems.has(item)),
  }))
  const failedItems = type === 'timer' ? items.filter((item) => isTimerFailed(getItemValue(item))) : []
  const emptyItems = items.filter((item) => getItemValue(item) === undefined)
  const hasItemGroups = itemGroups.length > 0

  const isMaxReached = (value: number) => {
    if (maxValue === undefined) return false
    return sortOrder === 'asc' ? value < maxValue : value > maxValue
  }

  const axisClass = cx('w-md-3 border-color-border-on-glass border-r')
  const rowClass = cx('flex items-start items-stretch', classNames?.row)
  const listClass = cx('flex h-fit flex-1 flex-wrap', classNames?.list)
  const itemClass = cx('pt-xs-7')

  const renderGroupAxis = (value?: number, label?: ReactNode) => (
    <div className={cx('pr-xs-6 relative flex items-center justify-end', axisClass)}>
      <span className="pr-xs-0 text-size-xs">
        {value === undefined ? (
          label
        ) : isMaxReached(value) ? (
          <span className="uppercase">{t('general.label.max')}</span>
        ) : renderAxis ? (
          renderAxis(value)
        ) : (
          <span className="font-family-mono">
            {type === 'timer' ? formatTime(value) : formatInteger(value, valueStep >= 1_000)}
            {type === 'percent' && <span className="ml-px">%</span>}
          </span>
        )}
      </span>
      <span className="bg-color-border-on-glass w-xs-3 absolute top-1/2 right-0 h-px" />
    </div>
  )

  return (
    <div className="flex h-fit flex-col">
      {hasItemGroups && sortOrder === 'asc' && renderGroupAxis(itemGroups[0].value - valueStep)}
      {hasItemGroups && sortOrder === 'desc' && renderGroupAxis(itemGroups[0].value)}

      {itemGroups.map(({ key, items: groupItems }, index) => (
        <Fragment key={key}>
          <div className={rowClass}>
            <div className={axisClass} />
            <ul className={listClass}>
              {groupItems.map((item) => (
                <li key={getItemId(item)} className={itemClass}>
                  {renderItem(item)}
                </li>
              ))}
            </ul>
          </div>
          {sortOrder === 'asc'
            ? renderGroupAxis(itemGroups[index].value)
            : renderGroupAxis(itemGroups[index + 1]?.value ?? endValue)}
        </Fragment>
      ))}

      {failedItems.length > 0 && (
        <>
          {hasItemGroups && <div className={cx('h-md-3', axisClass)} />}
          {renderGroupAxis(undefined, t('general.label.failed'))}
          <div className={rowClass}>
            <div className={axisClass} />
            <ul className={listClass}>
              {failedItems.map((item) => (
                <li key={getItemId(item)} className={itemClass}>
                  {renderItem(item)}
                </li>
              ))}
            </ul>
          </div>
        </>
      )}

      {emptyItems.length > 0 && (
        <>
          {(hasItemGroups || failedItems.length > 0) && <div className={cx('h-md-3', axisClass)} />}
          {renderGroupAxis(undefined, t('general.label.empty'))}
          <div className={rowClass}>
            <div className={axisClass} />
            <ul className={listClass}>
              {emptyItems.map((item) => (
                <li key={getItemId(item)}>{renderItem(item)}</li>
              ))}
            </ul>
          </div>
        </>
      )}
    </div>
  )
}
