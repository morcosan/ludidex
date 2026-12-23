import { faSkull } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { CircleCheckBigIcon, CrownIcon, SwordsIcon } from 'lucide-react'
import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { type GenshinDomainTrial } from '../../../data'
import { useUserDataStore } from '../../../state/use-user-data'
import { getTrialName, getTrialNames } from '../../../utils/genshin-utils'
import { formatTime } from '../../../utils/various'
import { useEnemyElements } from '../../_shared/use-enemy-elements'
import { ElementLabel } from '../../element-label/element-label'

type TrialRowProps = {
  trial: GenshinDomainTrial
}

export const TrialRow = ({ trial }: TrialRowProps) => {
  const { t } = useTranslation()
  const userTeams = useUserDataStore((state) => state.userData?.genshin?.teams)
  const currentName = getTrialName(trial)
  const { enemyLabelProps } = useEnemyElements(trial.enemy)
  const otherNames = [...new Set(getTrialNames(trial))].filter((name) => name !== currentName)

  const [bestTime, victoryCount, defeatCount] = useMemo(() => {
    let bestTime: number | undefined
    let victories = 0
    let defeats = 0
    for (const team of Object.values(userTeams ?? {})) {
      const time = team.domainTrials?.[trial.id]
      if (time === undefined) continue
      if (time === 0) {
        defeats++
      } else {
        victories++
        if (bestTime === undefined || time < bestTime) bestTime = time
      }
    }
    return [bestTime, victories, defeats]
  }, [userTeams, trial.id])

  const statsTooltip = [
    t('genshin.format.bestTime', { time: formatTime(bestTime) ?? t('general.label.none') }),
    t('genshin.format.victoryBy', { count: victoryCount }),
    t('genshin.format.defeatBy', { count: defeatCount }),
  ].join('; ')

  return (
    <span className="gap-xs-7 py-xs-2 flex w-full">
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
          <span className="text-size-xxs">{t('genshin.label.enemies')}:</span>
          <span className="gap-xs-2 flex items-center">
            <span className="font-weight-md leading-1">{trial.enemy.count}x</span>
            {enemyLabelProps.map(({ key, ...labelProps }) => (
              <ElementLabel key={key} size="sm" {...labelProps} />
            ))}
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
        <span>{victoryCount || '--'}</span>
        <CircleCheckBigIcon strokeWidth={3} aria-hidden className="size-xs-5 ml-px" />
        <span>{defeatCount || '--'}</span>
        <FontAwesomeIcon icon={faSkull} aria-hidden className="text-size-xxs" />
      </span>
    </span>
  )
}
