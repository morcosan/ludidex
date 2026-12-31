import { Card } from '@design-system'
import { useRef, type ReactNode } from 'react'
import { Controller, type Control, type FieldPath, type FieldValues } from 'react-hook-form'
import { useUserDataStore } from '../../state/use-user-data'
import { useRankingLabels } from '../../utils/use-ranking-labels'
import { useStickyOnTop } from '../../utils/use-sticky-on-top'
import { RatingField } from '../rating-field/rating-field'
import { StatusField } from '../status-field/status-field'

interface CardTemplateProps<T extends FieldValues> extends ReactProps {
  banner: ReactNode
  title: ReactNode
  titleIcon?: ReactNode
  control?: Control<T>
  editing?: boolean
  fieldNames?: (keyof T & ('rating' | 'status'))[]
  actions?: ReactNode
  classNames?: { content?: string }
}

export const CardTemplate = <T extends FieldValues>(props: CardTemplateProps<T>) => {
  const {
    actions,
    banner,
    children,
    className,
    classNames,
    control,
    editing,
    fieldNames = [],
    title,
    titleIcon,
  } = props
  const userPrefs = useUserDataStore((state) => state.userData?.preferences)
  const { ratingLabels } = useRankingLabels(userPrefs)
  const scrollRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLDivElement>(null)
  const isTitleSticky = useStickyOnTop({ scrollRef, stickyRef: titleRef })

  return (
    <Card
      className={cx('w-character-card max-w-full', className)}
      classNames={{ surface: 'p-0!', content: 'flex flex-col' }}
    >
      <div ref={scrollRef} className="p-xs-0 pb-xs-2! flex h-full flex-col overflow-y-auto">
        <div className="relative">
          {banner}

          <div className="top-xs-0 left-xs-0 right-xs-0 gap-y-xs-0 absolute z-10 flex flex-col">
            {control &&
              fieldNames.map((fieldName) => (
                <div key={fieldName} className="px-xs-2 py-xs-0 bg-color-white max-w-fit rounded-md">
                  <Controller
                    control={control}
                    name={fieldName as FieldPath<T>}
                    render={({ field }) =>
                      fieldName === 'rating' ? (
                        <RatingField
                          value={field.value ?? undefined}
                          labels={ratingLabels}
                          readonly={!editing}
                          className={cx(editing ? 'w-md-7 my-xs-1' : 'mr-xs-0')}
                          onChange={(value) => field.onChange(value ?? null)}
                        />
                      ) : (
                        <StatusField
                          value={field.value ?? undefined}
                          readonly={!editing}
                          className={cx(editing ? 'w-md-7 my-xs-1' : 'mr-xs-0')}
                          onChange={(value) => field.onChange(value ?? null)}
                        />
                      )
                    }
                  />
                </div>
              ))}
          </div>
        </div>

        <div
          ref={titleRef}
          className={cx(
            'my-xs-2 -top-xs-0 px-xs-8 py-xs-2 sticky z-10',
            'bg-color-bg-card rounded-t-md',
            isTitleSticky && 'border-color-border-subtle shadow-below-sm',
          )}
        >
          <div
            className={cx('min-h-field-h-lg text-size-xl leading-xs flex items-center', !editing && 'font-weight-lg')}
          >
            <div
              className={cx(
                '-ml-xs-5 pr-xs-5 transition-[width] ease-out has-[>:empty]:hidden',
                isTitleSticky ? 'pr-xs-2! w-fit' : 'w-0',
              )}
            >
              <div
                className={cx(
                  'origin-left transition-[scale,opacity] ease-out',
                  isTitleSticky ? 'scale-100 opacity-100' : 'scale-0 opacity-0',
                )}
              >
                {titleIcon}
              </div>
            </div>
            <div className="min-w-0 flex-1">{title}</div>
          </div>
        </div>

        <div className={cx('px-xs-8 pb-xs-4 gap-y-sm-2 flex flex-col', classNames?.content)}>{children}</div>

        {actions}
      </div>
    </Card>
  )
}
