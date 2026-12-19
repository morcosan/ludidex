import { faSkull } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { CircleCheckBigIcon, SwordsIcon } from 'lucide-react'
import { type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { GENSHIN_BOSSES, GENSHIN_DOMAIN_TRIALS, type TrialState, type TrialType } from '../../data'
import { type TeamData } from '../../state/types'
import { isTimerFailed } from '../../utils/various'
import { CardSection, type SectionItem } from './card-section'

interface SummaryItem extends SectionItem {
  key: TrialState
  label: ReactNode
  value: number
  classNames?: { progress?: string }
}

export interface TrialsSummaryProps extends ReactProps {
  type: TrialType
  trials: TeamData['domainTrials'] | TeamData['bossFights']
  variant: 'section' | 'header'
}

export const TrialsSummary = (props: TrialsSummaryProps) => {
  const { type, trials, variant, children, className } = props
  const { t } = useTranslation()
  const trialTimes = Object.values(trials ?? {})
  const completedTrials = trialTimes.filter((time) => !isTimerFailed(time)).length
  const failedTrials = trialTimes.filter(isTimerFailed).length
  const totalTrials = type === 'domain' ? GENSHIN_DOMAIN_TRIALS.length : GENSHIN_BOSSES.length
  const pendingTrials = totalTrials - completedTrials - failedTrials

  const iconClass = cx(
    'text-color-text-subtle',
    variant === 'section' ? 'size-xs-7' : 'size-xs-6 text-size-xs flex items-center',
  )
  const items: SummaryItem[] = [
    {
      key: 'completed',
      label: (
        <>
          <CircleCheckBigIcon strokeWidth={3} aria-hidden className={iconClass} />
          {t('general.label.completed')}
        </>
      ),
      value: completedTrials,
      classNames: { progress: 'bg-color-green-8 text-color-white px-xs-1' },
    },
    {
      key: 'failed',
      label: (
        <>
          <span className={iconClass}>
            <FontAwesomeIcon icon={faSkull} aria-hidden />
          </span>
          {t('general.label.failed')}
        </>
      ),
      value: failedTrials,
      classNames: { progress: 'bg-color-red-8 text-color-white px-xs-0' },
    },
    {
      key: 'pending',
      label: (
        <>
          <SwordsIcon strokeWidth={2.5} aria-hidden className={iconClass} />
          {t('general.label.pending')}
        </>
      ),
      value: pendingTrials,
      classNames: { progress: 'bg-color-grey-4 text-color-black px-xs-1' },
    },
  ]

  const progressBar = (
    <div
      className={cx(
        'h-xs-9 rounded-max relative flex overflow-hidden',
        variant === 'section' ? 'mt-xs-1 mb-xs-3' : 'mb-xs-2',
      )}
      aria-hidden
    >
      <div className="rounded-max absolute inset-0 z-10" />
      {items
        .filter(({ value }) => value > 0)
        .map(({ key, value, classNames }) => {
          return (
            <div
              key={key}
              className={cx('flex-center text-size-xxs min-w-fit leading-0 text-shadow-md', classNames?.progress)}
              style={{ width: `${(value / totalTrials) * 100}%` }}
            >
              {key !== 'pending' && value}
            </div>
          )
        })}
    </div>
  )

  return variant === 'section' ? (
    <CardSection
      title={t(type === 'domain' ? 'genshin.label.domainTrials' : 'genshin.label.bossFights')}
      items={items}
      className={className}
      classNames={{
        label: 'gap-xs-2 text-color-text-subtle flex items-center leading-1',
        value: 'font-weight-md pr-xs-0',
      }}
    >
      {progressBar}
      {children}
    </CardSection>
  ) : (
    <div className={cx('flex flex-col', className)}>
      {progressBar}
      <div className="text-size-sm mt-xs-3 pl-xs-1 pr-xs-2 flex justify-between">
        {items.map((item) => (
          <div key={item.key} className="gap-xs-1 flex items-center leading-1">
            {item.label}: <span className="font-weight-md">{item.value}</span>
          </div>
        ))}
      </div>
      {children}
    </div>
  )
}
