import { type ReactNode } from 'react'
import { PageSection } from '../page-section/page-section'

export interface SectionItem {
  key: string
  label: ReactNode
  value: ReactNode
}

interface CardSectionProps extends ReactProps {
  title: string
  items?: SectionItem[]
  actions?: ReactNode
  classNames?: {
    body?: string
    label?: string
    value?: string
  }
}

export const CardSection = ({ title, items, actions, children, classNames }: CardSectionProps) => {
  return (
    <PageSection
      surface="paper"
      title={title}
      actions={actions}
      className={cx(!items?.length && 'divide-none!')}
      classNames={{ body: cx('pt-0!', classNames?.body) }}
    >
      {items && items?.length > 0 && (
        <dl className="divide-color-border-subtle flex flex-col divide-y">
          {items.map((item) => (
            <div key={item.key} className="gap-xs-2 py-xs-2 text-size-sm flex justify-between">
              <dt className={cx('pr-xs-9 h-field-h-xs flex min-w-0 flex-1 items-center leading-1', classNames?.label)}>
                {item.label}
              </dt>
              {item.value && (
                <dd className={cx('min-h-field-h-xs flex items-center', classNames?.value)}>{item.value}</dd>
              )}
            </div>
          ))}
        </dl>
      )}
      {children}
    </PageSection>
  )
}
