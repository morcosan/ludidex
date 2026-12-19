import { Card, TextField } from '@design-system'
import { faSkull } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { CircleCheckBigIcon } from 'lucide-react'
import { type ReactNode } from 'react'
import { Controller, type Control } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { formatTime, isTimerFailed, parseTime } from '../../../utils/various'

export interface ItemTemplateProps extends ReactProps {
  id: string
  time: number | undefined
  control: Control<Record<string, string>>
  banner: ReactNode
  content: ReactNode
  editing?: boolean
}

export const ItemTemplate = (props: ItemTemplateProps) => {
  const { id, time, control, editing, banner, content, className, children, ...cardProps } = props
  const { t } = useTranslation()

  const formatValue = (value: string, onChange: (value: string) => void) => {
    const parsedTime = parseTime(value)

    if (parsedTime !== undefined && !isTimerFailed(parsedTime)) {
      onChange(formatTime(parsedTime) ?? '')
    }
  }

  return (
    <Card
      {...cardProps}
      className={className}
      classNames={{
        surface: 'p-px!',
        content: 'relative flex w-full items-center',
      }}
    >
      {banner}
      {content}

      <span className="flex-center pointer-events-none absolute inset-y-0 right-0 flex overflow-hidden">
        {!editing &&
          time !== undefined &&
          (isTimerFailed(time) ? (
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

      {editing ? (
        <Controller
          control={control}
          name={id}
          rules={{
            validate: (value) => !value.trim() || parseTime(value) !== undefined,
          }}
          render={({ field, fieldState }) => (
            <TextField
              {...field}
              id={`trials-modal-time-${id}`}
              size="xs"
              invalid={fieldState.invalid}
              placeholder="mm:ss"
              className="w-sm-8 m-xs-5 h-auto! self-stretch!"
              classNames={{ input: 'font-family-mono' }}
              onSubmit={() => formatValue(field.value, field.onChange)}
              onBlur={() => {
                formatValue(field.value, field.onChange)
                field.onBlur()
              }}
            />
          )}
        />
      ) : (
        <span className="m-xs-5 text-size-xs font-family-mono relative">
          {time === undefined ? (
            '--'
          ) : isTimerFailed(time) ? (
            <span className="text-size-xs font-family-sans font-weight-sm">{t('general.label.failed')}</span>
          ) : (
            formatTime(time)
          )}
        </span>
      )}

      {children}
    </Card>
  )
}
