import { Card, Image, TextField, TextHighlight } from '@design-system'
import { faSkull } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { CalendarDaysIcon, CircleCheckBigIcon, ShieldExclamationPointIcon } from 'lucide-react'
import { Controller, type Control } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { GENSHIN_DOMAINS, getTrialName, getTrialNames } from '../../../data'
import { type DomainTrialData } from '../../../state/types'
import { useUserAssetsStore } from '../../../state/use-user-assets'
import { formatTime, isTimerFailed, parseTime } from '../../../utils/various'
import { ElementIcon } from '../../element-icon/element-icon'

export interface TrialItemProps extends ReactProps {
  trial: DomainTrialData
  control: Control<Record<string, string>>
  editing?: boolean
  search?: string
  className?: string
}

export const TrialItem = (props: TrialItemProps) => {
  const { trial, editing, control, search, className } = props
  const { t } = useTranslation()
  const { getDomainImages } = useUserAssetsStore()
  const domain = GENSHIN_DOMAINS.find((item) => item.id === trial.domainId)
  const trialName = getTrialName(trial)
  const trialNames = getTrialNames(trial)
  const numeral = trialName.match(/\s+([IVXLCDM]+|\d+)$/i)?.[1]

  const sortedDmgTypes = [...trial.enemy.dmgTypes].sort((typeA, typeB) => {
    return Number(trial.enemy.resTypes.includes(typeB)) - Number(trial.enemy.resTypes.includes(typeA))
  })

  return (
    <Card
      className={className}
      classNames={{
        surface: 'p-px!',
        content: 'relative flex w-full items-center',
      }}
      data-trial-item
    >
      <span className="bg-color-grey-4 size-md-1 relative aspect-square overflow-hidden rounded-md">
        <Image srcs={getDomainImages(domain?.id || '')} className="size-full object-cover" />
        {numeral && (
          <span className="text-size-xl text-color-white flex-center font-weight-md absolute inset-0 text-shadow-md">
            {numeral}
          </span>
        )}
      </span>

      <span className="gap-xs-2 ml-xs-3 flex min-w-0 flex-1 flex-col leading-1">
        {/* NAME */}
        <span className="text-size-sm font-weight-md max-h-sm-2 line-clamp-2 flex items-center">
          <TextHighlight text={trialName} keyword={search} />
          {trialNames.length > 1 && (
            <span title={t('general.notice.nameChangesDaily')}>
              <CalendarDaysIcon strokeWidth={1.5} aria-hidden className="ml-xs-3 size-xs-6 text-color-text-subtle" />
            </span>
          )}
        </span>
        <TextHighlight
          text={domain?.name || ''}
          keyword={search}
          className="text-size-xs text-color-text-subtle truncate"
        />

        {/* ENEMY */}
        <span className="text-color-text-subtle gap-xs-2 text-size-xs flex items-center">
          <span className="font-weight-md">{trial.enemy.count}x</span>
          {sortedDmgTypes.map((type) => (
            <ElementIcon
              key={type}
              element={type}
              shielded={trial.enemy.resTypes.includes(type) || trial.enemy.tough}
              className="size-xs-5 cursor-help"
            />
          ))}
          {trial.enemy.tough && (
            <span
              role="img"
              aria-label={t('genshin.stats.highRes')}
              title={t('genshin.stats.highRes')}
              className="size-xs-5 relative block cursor-help"
            >
              <ShieldExclamationPointIcon aria-hidden className="size-xs-7 absolute inset-0 m-auto" />
            </span>
          )}
        </span>
      </span>

      {/* STICKER */}
      <span className="flex-center pointer-events-none absolute inset-y-0 right-0 flex overflow-hidden">
        {!editing &&
          trial.time !== undefined &&
          (isTimerFailed(trial.time) ? (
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

      {/* TIME VALUE */}
      {editing ? (
        <Controller
          control={control}
          name={trial.id}
          rules={{
            validate: (value) => !value.trim() || parseTime(value) !== undefined,
          }}
          render={({ field, fieldState }) => (
            <TextField
              {...field}
              id={`trials-modal-time-${trial.id}`}
              size="xs"
              invalid={fieldState.invalid}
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
          {trial.time === undefined ? (
            '--'
          ) : isTimerFailed(trial.time) ? (
            <span className="text-size-xs font-family-sans font-weight-sm">{t('general.label.failed')}</span>
          ) : (
            formatTime(trial.time)
          )}
        </span>
      )}
    </Card>
  )
}
