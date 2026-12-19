import { Card, Image, TextField, TextHighlight } from '@design-system'
import { faSkull } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { CircleCheckBigIcon } from 'lucide-react'
import { Controller, type Control } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { type BossData } from '../../../state/types'
import { useUserAssetsStore } from '../../../state/use-user-assets'
import { formatTime, isTimerFailed, parseTime } from '../../../utils/various'

export interface BossFightItemProps extends ReactProps {
  boss: BossData & { time?: number }
  control: Control<Record<string, string>>
  editing?: boolean
  search?: string
}

export const BossFightItem = (props: BossFightItemProps) => {
  const { boss, editing, control, search, className } = props
  const { t } = useTranslation()
  const { getBossImages } = useUserAssetsStore()

  return (
    <Card
      className={className}
      classNames={{
        surface: 'p-px!',
        content: 'relative flex w-full items-center',
      }}
      data-boss-fight-item
    >
      <span className="bg-color-grey-4 size-md-1 relative aspect-square overflow-hidden rounded-md">
        <Image srcs={getBossImages(boss.id)} className="size-full object-cover" />
      </span>

      <span className="gap-xs-2 ml-xs-3 flex min-w-0 flex-1 flex-col leading-1">
        <span className="text-size-sm font-weight-md max-h-sm-2 line-clamp-2 flex items-center">
          <TextHighlight text={boss.name} keyword={search} />
        </span>
        <span className="text-size-xs text-color-text-subtle truncate">
          {boss.type === 'normal' ? t('genshin.bossType.normal') : t('genshin.bossType.legend')}
        </span>
      </span>

      <span className="flex-center pointer-events-none absolute inset-y-0 right-0 flex overflow-hidden">
        {!editing &&
          boss.time !== undefined &&
          (isTimerFailed(boss.time) ? (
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
          name={boss.id}
          rules={{
            validate: (value) => !value.trim() || parseTime(value) !== undefined,
          }}
          render={({ field, fieldState }) => (
            <TextField
              {...field}
              id={`trials-modal-time-${boss.id}`}
              size="xs"
              invalid={fieldState.invalid}
              placeholder="mm:ss"
              className="w-sm-8 m-xs-5 h-auto! self-stretch!"
              classNames={{ input: 'font-family-mono' }}
              onBlur={() => {
                field.onBlur()
                const parsedTime = parseTime(field.value)
                if (parsedTime !== undefined && !isTimerFailed(parsedTime)) {
                  field.onChange(formatTime(parsedTime) ?? '')
                }
              }}
            />
          )}
        />
      ) : (
        <span className="m-xs-5 text-size-xs font-family-mono relative">
          {boss.time === undefined ? (
            '--'
          ) : isTimerFailed(boss.time) ? (
            <span className="text-size-xs font-family-sans font-weight-sm">{t('general.label.failed')}</span>
          ) : (
            formatTime(boss.time)
          )}
        </span>
      )}
    </Card>
  )
}
