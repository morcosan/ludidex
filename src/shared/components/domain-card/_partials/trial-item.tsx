import { ShieldExclamationPointIcon, SwordsIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { getTrialName, getTrialNames, type GenshinDomainTrial } from '../../../data'
import { ElementIcon } from '../../element-icon/element-icon'

type TrialItemProps = {
  trial: GenshinDomainTrial
}

export const TrialItem = ({ trial }: TrialItemProps) => {
  const { t } = useTranslation()
  const currentName = getTrialName(trial)
  const otherNames = [...new Set(getTrialNames(trial))].filter((name) => name !== currentName)

  const sortedDmgTypes = [...trial.enemy.dmgTypes].sort((typeA, typeB) => {
    return Number(trial.enemy.resTypes.includes(typeB)) - Number(trial.enemy.resTypes.includes(typeA))
  })

  return (
    <span className="gap-xs-2 py-xs-1 flex min-w-0 leading-1">
      <SwordsIcon aria-hidden className="size-xs-7 text-color-text-subtle" />

      <span className="gap-xs-2 flex min-w-0 flex-1 flex-col pt-px">
        {/* NAME */}
        {otherNames.length > 0 ? (
          <span className="gap-xs-2 flex flex-col">
            <span>{currentName}</span>
            {otherNames.map((name) => (
              <span key={name} className="text-color-text-subtle text-size-xs">
                {name}
              </span>
            ))}
          </span>
        ) : (
          currentName
        )}

        {/* ENEMY */}
        <span className="mt-xs-1 text-color-text-subtle gap-xs-2 text-size-xs flex items-center">
          <span>{trial.enemy.count}x</span>
          {sortedDmgTypes.map((type) => (
            <ElementIcon
              key={type}
              element={type}
              shielded={trial.enemy.resTypes.includes(type) || trial.enemy.tough}
              className="size-xs-5"
            />
          ))}
          {trial.enemy.tough && (
            <span
              role="img"
              aria-label={t('game.stats.highRes')}
              title={t('game.stats.highRes')}
              className="size-xs-5 relative block"
            >
              <ShieldExclamationPointIcon aria-hidden className="size-xs-7 absolute inset-0 m-auto" />
            </span>
          )}
        </span>
      </span>
    </span>
  )
}
