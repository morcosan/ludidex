import { useTranslation } from 'react-i18next'
import { Breadcrumb } from '../breadcrumb/breadcrumb'

export interface ListHeaderProps extends ReactProps {
  title: string
  itemCount?: number
  viewName?: string
  filterCount?: number
  search?: string
  surface?: 'glass' | 'paper'
  mobile?: boolean
}

export const ListHeader = (props: ListHeaderProps) => {
  const { title, itemCount, viewName, filterCount = 0, search, surface, mobile, className } = props
  const { t } = useTranslation()
  const Component = surface === 'glass' ? 'h1' : 'h2'
  const currFilterCount = mobile ? filterCount + 1 : filterCount

  return (
    <Component className={cx('flex overflow-x-auto whitespace-nowrap', className)}>
      <Breadcrumb first surface={surface}>
        {title} {itemCount !== undefined && `(${itemCount})`}
      </Breadcrumb>

      {viewName && <Breadcrumb surface={surface}>{viewName}</Breadcrumb>}

      {currFilterCount > 0 && (
        <Breadcrumb surface={surface}>{t('general.format.withFilters', { count: currFilterCount })}</Breadcrumb>
      )}

      {search && !mobile && (
        <Breadcrumb surface={surface}>{t('general.format.withSearch', { keyword: search })}</Breadcrumb>
      )}
    </Component>
  )
}
