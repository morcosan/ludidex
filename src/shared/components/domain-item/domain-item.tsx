import { Card, Image, TextHighlight } from '@design-system'
import { SwordsIcon } from 'lucide-react'
import { type DomainData } from '../../state/types'
import { useUserAssetsStore } from '../../state/use-user-assets'

export interface DomainItemProps extends ReactProps<HTMLDivElement | HTMLButtonElement | HTMLAnchorElement> {
  domain: DomainData
  selected?: boolean
  labelTop?: string | null
  search?: string
  className?: string
  onClick?: (domain: DomainData) => void
}

export const DomainItem = (props: DomainItemProps) => {
  const { domain, selected, labelTop, search, className, children, onClick, ref } = props
  const { getDomainImages } = useUserAssetsStore()

  const sizeClass = cx('w-lg-2')
  const labelRootClass = cx('right-xs-1 absolute left-px z-10 flex')
  const labelTextClass = cx(
    'px-xs-1 py-xs-0 bg-color-white-alpha-15 max-w-full rounded-xs',
    'text-size-xxs font-weight-md truncate leading-1',
  )

  return (
    <Card
      ref={ref}
      state={selected ? 'selected' : 'active'}
      className={className}
      classNames={{
        surface: 'p-xs-0!',
        content: 'relative flex w-full flex-col',
      }}
      data-domain-item
      onClick={() => onClick?.(domain)}
    >
      <span className={cx(sizeClass, 'bg-color-grey-3 relative aspect-2/1 overflow-hidden rounded-md')}>
        <Image srcs={getDomainImages(domain.id)} className="size-full object-cover" />

        {labelTop && (
          <span className={cx('top-px', labelRootClass)}>
            <span className={cx(labelTextClass, 'rounded-tl-sm!')}>{labelTop}</span>
          </span>
        )}

        <span className={cx('bottom-px', labelRootClass)}>
          <span className={cx(labelTextClass, 'flex items-center rounded-bl-sm!')}>
            {domain.trials.length}
            <SwordsIcon aria-hidden className="size-xs-6 ml-xs-1" />
          </span>
        </span>
      </span>

      <span
        className={cx(
          'translate-y-xs-0 py-xs-1 min-h-lh rounded-b-md',
          'text-size-xs truncate text-center leading-1',
          sizeClass,
        )}
      >
        <TextHighlight text={domain.name} keyword={search} />
      </span>

      {children}
    </Card>
  )
}
