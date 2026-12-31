import { useTranslation } from 'react-i18next'
import { Breadcrumb } from '../breadcrumb/breadcrumb'

export interface ListHeaderProps extends ReactProps {
  title: string
  itemCount?: number
  viewName?: string
  filterCount?: number
  search?: string
  surface?: 'glass' | 'paper'
}

export const ListHeader = (props: ListHeaderProps) => {
  const { title, itemCount, viewName, filterCount = 0, search, surface, className } = props
  const { t } = useTranslation()
  const Component = surface === 'glass' ? 'h1' : 'h2'

  return (
    <Component className={cx('flex overflow-x-auto whitespace-nowrap', className)}>
      <Breadcrumb first surface={surface}>
        {title} {itemCount !== undefined && `(${itemCount})`}
      </Breadcrumb>

      {viewName && <Breadcrumb surface={surface}>{viewName}</Breadcrumb>}

      {filterCount > 0 && (
        <Breadcrumb surface={surface}>{t('general.format.withFilters', { count: filterCount })}</Breadcrumb>
      )}

      {search && <Breadcrumb surface={surface}>{t('general.format.withSearch', { keyword: search })}</Breadcrumb>}
    </Component>
  )
}
