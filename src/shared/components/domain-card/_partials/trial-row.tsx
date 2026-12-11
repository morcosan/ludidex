import { faSkull } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { CircleCheckBigIcon, CrownIcon, ShieldExclamationPointIcon, SwordsIcon } from 'lucide-react'
import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { getTrialName, getTrialNames, type GenshinDomainTrial } from '../../../data'
import { useUserDataStore } from '../../../state/use-user-data'
import { formatTime, isTimerFailed } from '../../../utils/various'
import { ElementIcon } from '../../element-icon/element-icon'

type TrialRowProps = {
  trial: GenshinDomainTrial
}

export const TrialRow = ({ trial }: TrialRowProps) => {
  const { t } = useTranslation()
  const userTeams = useUserDataStore((state) => state.userData?.genshin?.teams)
  const currentName = getTrialName(trial)
  const otherNames = [...new Set(getTrialNames(trial))].filter((name) => name !== currentName)

  const [bestTime, doneCount, failCount] = useMemo(() => {
    let bestTime: number | undefined
    let completed = 0
    let failed = 0
    for (const team of Object.values(userTeams ?? {})) {
      const time = team.trials?.[trial.id]
      if (time === undefined) continue
      if (isTimerFailed(time)) {
        failed++
      } else {
        completed++
        if (bestTime === undefined || time < bestTime) bestTime = time
      }
    }
    return [bestTime, completed, failed]
  }, [userTeams, trial.id])

  const statsTooltip = [
    t('genshin.format.bestTime', { time: formatTime(bestTime) ?? t('general.label.none') }),
    t('general.format.completedBy', { count: doneCount }),
    t('general.format.failedBy', { count: failCount }),
  ].join('; ')

  const sortedDmgTypes = [...trial.enemy.dmgTypes].sort((typeA, typeB) => {
    return Number(trial.enemy.resTypes.includes(typeB)) - Number(trial.enemy.resTypes.includes(typeA))
  })

  return (
    <span className="gap-xs-7 py-xs-2 flex min-w-0">
      {/* LEFT */}
      <span className="ml-xs-7 pl-xs-2 flex min-w-0 flex-1 flex-col pt-px">
        {/* NAME */}
        <span className="gap-xs-1 leading-xs flex flex-col">
          <span className="font-weight-md relative block">
            <SwordsIcon
              aria-hidden
              className="size-xs-7 text-color-text-subtle -left-xs-2 absolute top-0 -translate-x-full"
            />
            {currentName}
          </span>
          {otherNames.map((name) => (
            <span key={name} className="text-color-text-subtle text-size-xs">
              {name}
            </span>
          ))}
        </span>

        {/* ENEMIES */}
        <span
          className={cx(
            'text-color-text-placeholder gap-xs-0 flex flex-col',
            otherNames.length ? 'mt-xs-4' : 'mt-xs-2',
          )}
        >
          <span className="text-size-xxs">{t('general.label.enemies')}:</span>
          <span className="gap-xs-2 flex items-center">
            <span className="font-weight-md leading-1">{trial.enemy.count}x</span>
            {sortedDmgTypes.map((type) => (
              <ElementIcon
                key={type}
                element={type}
                shielded={trial.enemy.resTypes.includes(type) || trial.enemy.tough}
                className="size-xs-6 cursor-help"
              />
            ))}
            {trial.enemy.tough && (
              <span
                role="img"
                aria-label={t('genshin.stats.highRes')}
                title={t('genshin.stats.highRes')}
                className="size-xs-6 relative block cursor-help"
              >
                <ShieldExclamationPointIcon aria-hidden className="size-xs-8 absolute inset-0 m-auto" />
              </span>
            )}
          </span>
        </span>
      </span>

      {/* RIGHT */}
      <span
        title={statsTooltip}
        className={cx(
          'gap-y-xs-3 gap-x-xs-1 p-xs-0 grid h-fit grid-cols-[1fr_auto]',
          'text-color-text-subtle text-size-xs cursor-help text-right leading-1',
        )}
      >
        <span className="font-weight-md">{formatTime(bestTime) ?? '--'}</span>
        <CrownIcon aria-hidden fill="currentColor" className="size-xs-5 -mt-px" />
        <span>{doneCount || '--'}</span>
        <CircleCheckBigIcon strokeWidth={3} aria-hidden className="size-xs-5 ml-px" />
        <span>{failCount || '--'}</span>
        <FontAwesomeIcon icon={faSkull} aria-hidden className="text-size-xxs" />
      </span>
    </span>
  )
}
