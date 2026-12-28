import { Card, TextField } from '@design-system'
import { faSkull } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { CircleCheckBigIcon } from 'lucide-react'
import { type ReactNode } from 'react'
import { Controller, type Control } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { formatTime, parseTime } from '../../../utils/various'

export interface ItemTemplateProps extends ReactProps {
  id: string
  time: number | undefined
  control: Control<Record<string, string>>
  banner: ReactNode
  title: ReactNode
  subtitle: ReactNode
  details: ReactNode
  editing?: boolean
}

export const ItemTemplate = (props: ItemTemplateProps) => {
  const { id, time, control, editing, banner, title, subtitle, details, className, children } = props
  const { t } = useTranslation()

  const formatValue = (value: string, onChange: (value: string) => void) => {
    const parsedTime = parseTime(value)
    if (parsedTime === 0) onChange('0')
    if (parsedTime) onChange(formatTime(parsedTime) ?? '')
  }

  return (
    <Card
      className={className}
      classNames={{
        surface: 'p-px!',
        content: 'relative flex w-full items-center',
      }}
    >
      {/* TIME STICKER */}
      <span className="flex-center pointer-events-none absolute inset-y-0 right-0 flex overflow-hidden">
        {!editing &&
          time !== undefined &&
          (time === 0 ? (
            <FontAwesomeIcon
              icon={faSkull}
              aria-hidden
              className="text-color-red-1 translate-x-xs-7 -translate-y-xs-7 text-[70px]"
            />
          ) : (
            <CircleCheckBigIcon
              strokeWidth={3}
              aria-hidden
              className="text-color-green-1 size-md-2 translate-x-xs-5 -translate-y-xs-7"
            />
          ))}
      </span>

      {/* BANNER */}
      <span className="size-md-1 aspect-square overflow-hidden rounded-md">{banner}</span>

      <span className="gap-xs-2 ml-xs-3 flex min-w-0 flex-1 flex-col leading-1">
        {/* TITLE */}
        <span className="text-size-sm font-weight-md max-h-sm-2 line-clamp-2 flex items-center">{title}</span>
        {/* SUBTITLE */}
        <span className="text-size-xs text-color-text-subtle truncate">{subtitle}</span>
        {/* DETAILS */}
        <span className="text-color-text-subtle gap-xs-1 text-size-xs flex items-center">{details}</span>
      </span>

      {/* TIME */}
      {editing ? (
        <Controller
          control={control}
          name={id}
          rules={{
            validate: (value) => !value.trim() || parseTime(value) !== undefined,
          }}
          render={({ field, fieldState }) => (
            <div className="p-xs-5 bg-color-white-alpha-12 z-10 flex h-full rounded-r-md">
              <TextField
                {...field}
                id={`trials-modal-time-${id}`}
                size="xs"
                invalid={fieldState.invalid}
                placeholder="mm:ss"
                className="w-sm-8 h-auto!"
                classNames={{ input: 'font-family-mono' }}
                onSubmit={() => formatValue(field.value, field.onChange)}
                onBlur={() => {
                  formatValue(field.value, field.onChange)
                  field.onBlur()
                }}
              />
            </div>
          )}
        />
      ) : (
        <span className="m-xs-5 text-size-xs font-family-mono relative">
          {time === undefined ? (
            '--'
          ) : time === 0 ? (
            <span className="text-size-xs font-family-sans font-weight-sm">{t('general.label.defeat')}</span>
          ) : (
            formatTime(time)
          )}
        </span>
      )}

      {children}
    </Card>
  )
}
